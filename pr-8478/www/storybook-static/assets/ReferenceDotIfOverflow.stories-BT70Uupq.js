import{R as e}from"./iframe-BAckiTda.js";import{R as m}from"./zIndexSlice-DOqIufn7.js";import{C as s}from"./ComposedChart-0hWRpe80.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D0yvy0aC.js";import{X as f}from"./XAxis-BsL85Y-h.js";import{Y as l}from"./YAxis-XEDccWB-.js";import{R as d}from"./ReferenceDot-DnlMGBMJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-WqViQFR_.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-LAPAyUXX.js";import"./index-CgTADvBe.js";import"./index-DV-H2wQv.js";import"./RechartsWrapper-BH2cVUyB.js";import"./axisSelectors-B3ylXVVk.js";import"./polarAxisSelectors-DEb0SWw8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-pAgp6x_N.js";import"./index-CKDHvBaB.js";import"./index-blGy-L0b.js";import"./renderedTicksSlice-DAVTJXnS.js";import"./index-DPoXaP3G.js";import"./fillDefinitions-BZfr1IQP.js";import"./CartesianChart-C9ZI-Hfs.js";import"./chartDataContext-C0X2dBp9.js";import"./CategoricalChart-9X-Hfb3f.js";import"./CartesianAxis-CJWeujrp.js";import"./Layer-Ce-q_0cF.js";import"./Text-CM3OYNiJ.js";import"./ZIndexLayer-DEzqFT7w.js";import"./Label-DRp-kao9.js";import"./types-CY4_E38V.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-BzqnOjAe.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
