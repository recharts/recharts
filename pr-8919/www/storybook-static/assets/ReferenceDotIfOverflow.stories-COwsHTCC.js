import{R as e}from"./iframe-DKHvUdoo.js";import{R as m}from"./zIndexSlice-Dqc8ejOg.js";import{C as p}from"./ComposedChart-CzLjwplh.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Drs4vNqU.js";import{X as f}from"./XAxis-s4tpgkls.js";import{Y as l}from"./YAxis-BGfcY9b6.js";import{R as d}from"./ReferenceDot-CaaKvLES.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./RechartsWrapper-CtcNwQtM.js";import"./axisSelectors-n76b2JY1.js";import"./viewport-D_gjDqDo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CwuQLx6h.js";import"./index-04Yn_JrK.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./CartesianChart-dqrmwCbb.js";import"./chartDataContext-VyTg330r.js";import"./CategoricalChart-CHYKyhXr.js";import"./getTicks-qUU0jrDV.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./Layer-9DOU7S1-.js";import"./Label-VuGrtqZg.js";import"./types-DXlEpXQg.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-D0kHgRbp.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
