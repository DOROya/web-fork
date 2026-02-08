document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    const logToConsole = (data) => {
        console.log("New Submission Received:");
        console.table(data);
    };

    const saveToLocalStorage = (data) => {
        const existingSubmissions = JSON.parse(localStorage.getItem('contact_submissions')) || [];
        
        const submissionWithDate = { ...data, submittedAt: new Date().toLocaleString() };
        
        existingSubmissions.push(submissionWithDate);
        
        localStorage.setItem('contact_submissions', JSON.stringify(existingSubmissions));
        
        console.log(`Stored! Total submissions: ${existingSubmissions.length}`);
    };

























    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());

            saveToLocalStorage(data);

            if (formMessage) {
                formMessage.textContent = `Submission saved successfully!`;
                formMessage.classList.remove('opacity-0');
                formMessage.classList.add('opacity-100', 'bg-blue-100', 'text-blue-800', 'text-center');
                
                setTimeout(() => formMessage.classList.replace('opacity-100', 'opacity-0'), 3000);
            }

            this.reset();
        });
    }































    function viewSubmissions() {
        const list = document.getElementById('submissions-list');
        const mobileList = document.getElementById('mobile-submissions');
        const data = JSON.parse(localStorage.getItem('contact_submissions')) || [];

        if (data.length === 0) {
            const empty = document.getElementById('empty-state');
            if (empty) empty.classList.remove('hidden');
            if (mobileList) mobileList.classList.add('hidden');
            return;
        }

        const reversedData = [...data].reverse();

        // Desktop table view
        if (list) {
            list.innerHTML = reversedData.map(entry => `
                <tr class="hover:bg-gray-50 transition-colors">
                    <td class="px-4 py-4 text-xs font-mono text-gray-500">${entry.submittedAt}</td>
                    <td class="px-4 py-4 font-semibold text-gray-900">${entry.name}</td>
                    <td class="px-4 py-4 text-blue-600 font-medium">${entry.contact || 'N/A'}</td>
                    <td class="px-4 py-4 text-blue-600">${entry.email}</td>
                    <td class="px-4 py-4 text-gray-600 max-w-xs truncate">${entry.message}</td>
                </tr>
            `).join('');
        }

        // Mobile card view
        if (mobileList) {
            mobileList.innerHTML = reversedData.map(entry => `
                <div class="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow">
                    <div class="flex items-start justify-between mb-3">
                        <div class="flex-1">
                            <h3 class="font-bold text-gray-900 text-lg mb-1">${entry.name}</h3>
                            <p class="text-xs text-gray-500 font-mono">${entry.submittedAt}</p>
                        </div>
                    </div>
                    <div class="space-y-2 mb-3">
                        <div class="flex items-center text-sm">
                            <svg class="w-4 h-4 mr-2 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                            </svg>
                            <span class="text-blue-600 font-medium">${entry.contact || 'No contact provided'}</span>
                        </div>
                        <div class="flex items-center text-sm">
                            <svg class="w-4 h-4 mr-2 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                            <span class="text-blue-600 break-all">${entry.email}</span>
                        </div>
                    </div>
                    <div class="pt-3 border-t border-gray-200">
                        <p class="text-sm font-semibold text-gray-700 mb-1">Message:</p>
                        <p class="text-sm text-gray-600 leading-relaxed">${entry.message}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    const submissionsList = document.getElementById('submissions-list');
    const mobileSubmissionsList = document.getElementById('mobile-submissions');

    if (submissionsList || mobileSubmissionsList) {
        viewSubmissions();
    }

});