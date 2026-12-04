import{R as e}from"./iframe-CFz3XxIi.js";import{R as m}from"./zIndexSlice-DcOdJCFF.js";import{C as s}from"./ComposedChart-DO9J_7b4.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D8XWX8dU.js";import{X as f}from"./XAxis-DKhWbPq2.js";import{Y as l}from"./YAxis-C9Fqw8X3.js";import{R as d}from"./ReferenceDot-hBIvAPw9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./RechartsWrapper-uxOT7Fu9.js";import"./axisSelectors-DvDNH-p_.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dyg3k455.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./CartesianAxis-BpdNZYSI.js";import"./Layer-DX2_EdRe.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./Label-DNX4UgvP.js";import"./types-B9Aji4Dh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-gxUASLNJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
