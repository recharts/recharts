import{R as e}from"./iframe-CmRgD399.js";import{R as m}from"./zIndexSlice-B73vcrtS.js";import{C as s}from"./ComposedChart-DLMcvBUm.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B-VGaZQu.js";import{X as f}from"./XAxis-CUkCn6uc.js";import{Y as l}from"./YAxis-DwKs3EIb.js";import{R as d}from"./ReferenceDot-BZNwlPG0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-cD3C730f.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./RechartsWrapper-WdjS1FFC.js";import"./axisSelectors-CVBh2ZmV.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-De9mOPKj.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./CartesianAxis-DVV5YGNZ.js";import"./Layer-Chg0BFk_.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./Label-C47qwOUR.js";import"./types-DIYavr-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-BIEdy3s5.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
