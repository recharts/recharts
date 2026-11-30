import{R as e}from"./iframe-C2-Lx8ko.js";import{R as m}from"./zIndexSlice-Cs56HYfn.js";import{C as s}from"./ComposedChart-cnyZkC-J.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DItE60Fe.js";import{X as f}from"./XAxis-BqSaoAtW.js";import{Y as l}from"./YAxis-c2CieNiq.js";import{R as d}from"./ReferenceDot-QBD1SE0T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-sQieaX07.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bc5MAE-2.js";import"./index-BipzMehX.js";import"./index-ulsjqbtY.js";import"./RechartsWrapper-CoMA8JzY.js";import"./axisSelectors-CfPNsV3J.js";import"./polarAxisSelectors-WBuKtnbw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Civ1jxDW.js";import"./index-BVQxqir8.js";import"./index-CNYKzeuz.js";import"./renderedTicksSlice-BgvKdJoL.js";import"./index-4S5krY8b.js";import"./fillDefinitions-ZrLaWAi1.js";import"./CartesianChart-CtiFKSR2.js";import"./chartDataContext-DOIsUDkG.js";import"./CategoricalChart-C07jsRvD.js";import"./CartesianAxis-DiGqGuC3.js";import"./Layer-DP-Bkfcq.js";import"./Text-G3lievnl.js";import"./ZIndexLayer-2QxLUTcE.js";import"./Label-BTc3_6lN.js";import"./types-CH6u5SkL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Dot-BIYi_Ftr.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
