import{R as e}from"./iframe-N76OpCzS.js";import{R as m}from"./zIndexSlice-Tqcj6VRM.js";import{C as s}from"./ComposedChart-DlJhkuls.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-tjebG1dW.js";import{X as f}from"./XAxis-DmNcZQsd.js";import{Y as l}from"./YAxis-DZGYEbw4.js";import{R as d}from"./ReferenceDot-EDmLURLR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-TV38mx.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-S2mOCsif.js";import"./index-BpnJinDB.js";import"./index-DHqb46_r.js";import"./RechartsWrapper-Bd3Bt8nR.js";import"./axisSelectors-uVG132wl.js";import"./polarAxisSelectors-DqVKchIX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-T0f1NrTp.js";import"./index-DClHje7h.js";import"./renderedTicksSlice-WQMkNgRN.js";import"./index-BlnsenxF.js";import"./fillDefinitions-y1gn1Kyh.js";import"./CartesianChart-Na3e3JoN.js";import"./chartDataContext-CJM_YnMl.js";import"./CategoricalChart-B4QjSdfZ.js";import"./CartesianAxis-m8-K0A5k.js";import"./tags-1ets24TJ.js";import"./Layer-C0LhKnCT.js";import"./Text-CPcRzTh3.js";import"./ZIndexLayer-DM2-OSYd.js";import"./Label-BF1dmjYX.js";import"./types-CHt__MfM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Hxt6Qm55.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
