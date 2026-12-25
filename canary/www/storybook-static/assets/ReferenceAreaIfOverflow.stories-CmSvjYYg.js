import{R as e}from"./iframe-BX8sIZS1.js";import{R as s}from"./zIndexSlice-DrTlyTBV.js";import{C as p}from"./ComposedChart-BB-FyEm0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid--2EqUadg.js";import{X as d}from"./XAxis-v3Bnx7Dz.js";import{Y as l}from"./YAxis-BXc3rVHB.js";import{R as h}from"./ReferenceArea-BhGUvivv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiZ7KpdS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BexaJwUr.js";import"./index-Ib4DQBS-.js";import"./index--TC6GV2G.js";import"./RechartsWrapper-DlQFYab0.js";import"./axisSelectors-Dpmob2xQ.js";import"./polarAxisSelectors-CCOCprU6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DRRpqQ_B.js";import"./index-DI-v7bkk.js";import"./renderedTicksSlice-aA_bmIKd.js";import"./index-CdUcz9vM.js";import"./fillDefinitions-ClIIu5QD.js";import"./CartesianChart-X-esWSHy.js";import"./chartDataContext-CrEKuBM5.js";import"./CategoricalChart-CQJBYuvz.js";import"./CartesianAxis-DYixb2cg.js";import"./tags-1ets24TJ.js";import"./Layer-CZYOTSzc.js";import"./Text-C_Y1VShP.js";import"./ZIndexLayer-6oZFZP9Y.js";import"./Label-Dcpl1Ek9.js";import"./types-aJ27gkYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-e3aKHLzg.js";import"./useAnimationId-Dq5dh_Cm.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
