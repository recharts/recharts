import{R as e}from"./iframe-DCEFe9RD.js";import{R as m}from"./zIndexSlice-BTJnuKlh.js";import{C as s}from"./ComposedChart-CKh0S26y.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BW0SVqgg.js";import{X as f}from"./XAxis-Dh01aYO6.js";import{Y as l}from"./YAxis-i6QZatNN.js";import{R as d}from"./ReferenceDot-DIaDsaL-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./RechartsWrapper-Bx6m789_.js";import"./axisSelectors-ASFTPRoA.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./chartDataContext-DAWe3a3F.js";import"./CategoricalChart-JPwozMpJ.js";import"./CartesianAxis-r3vUqIgQ.js";import"./Layer-B8xs5iP8.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./Label-2yaQ3wf-.js";import"./types-B_wT6B8A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-BOjD-lCu.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
