import{R as e}from"./iframe-CHQYOZhB.js";import{R as m}from"./zIndexSlice-DYwvyUJ9.js";import{C as s}from"./ComposedChart-D5L8LTXn.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BdAxoidp.js";import{X as f}from"./XAxis-BEL3RkR5.js";import{Y as l}from"./YAxis-fJ1IrP1r.js";import{R as d}from"./ReferenceDot-C8o727Gv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSAmY9P5.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ1BRsQ8.js";import"./index-C5RyAP1m.js";import"./index-_AC1cgI0.js";import"./RechartsWrapper-DDSrr1to.js";import"./axisSelectors-DiUNeKBY.js";import"./polarAxisSelectors-CZWMlBbD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-a_EfKxQc.js";import"./index-D5V4FQqy.js";import"./renderedTicksSlice-DwqehTJc.js";import"./index-BP0MHMpF.js";import"./fillDefinitions-w-nhoJ-g.js";import"./CartesianChart-DrFfOh32.js";import"./chartDataContext-CNw7zgIn.js";import"./CategoricalChart-C0XhcWcE.js";import"./CartesianAxis-D_jCvz0S.js";import"./tags-1ets24TJ.js";import"./Layer-BLrcE7t7.js";import"./Text-C5VEx6IU.js";import"./ZIndexLayer-D7Mr74e8.js";import"./Label-CcbpBu04.js";import"./types-DUHJoVvR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DuTIlmYi.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
