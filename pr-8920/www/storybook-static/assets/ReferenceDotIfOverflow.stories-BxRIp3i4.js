import{R as e}from"./iframe-CE30wJkH.js";import{R as m}from"./zIndexSlice-CuoRFupd.js";import{C as p}from"./ComposedChart-C2eieBCO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CF1lReHi.js";import{X as f}from"./XAxis-BStF43uH.js";import{Y as l}from"./YAxis-yheFwncj.js";import{R as d}from"./ReferenceDot-DrYcJK49.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qTH-B0FL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B2dMqkwe.js";import"./index-np7ec9ju.js";import"./index-B73d7Wj-.js";import"./RechartsWrapper-Y5_v8o-6.js";import"./axisSelectors-Cx7lOYIG.js";import"./viewport-DQWU9V8a.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DLGM_gSZ.js";import"./index--Yj5DNTS.js";import"./renderedTicksSlice-BWWWEA0b.js";import"./index-DandOPiY.js";import"./fillDefinitions-DlaXsMHM.js";import"./CartesianChart-DzY6zlLF.js";import"./chartDataContext-XJoGnfiO.js";import"./CategoricalChart-DfTtwx5j.js";import"./getTicks-BfTHXF8L.js";import"./Text-hbQ1VhZ5.js";import"./ZIndexLayer-PUvnz1eC.js";import"./CartesianAxis-sSt89M5M.js";import"./tags-1ets24TJ.js";import"./Layer-BhrmgyQm.js";import"./Label-Dluf6l4j.js";import"./types-cMXtuxtn.js";import"./zoomAnimationRegistry-DmndC3QA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-Dv1IfH8l.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
