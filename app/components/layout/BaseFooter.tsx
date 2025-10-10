"use client";

const BaseFooter = () => {
    return (
        <footer className="container py-10">
            <p>
                &copy; {new Date().getFullYear()} InvoiceGEN. All rights reserved.
            </p>
        </footer>
    );
};

export default BaseFooter;
