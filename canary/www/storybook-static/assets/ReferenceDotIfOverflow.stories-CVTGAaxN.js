import{R as e}from"./iframe-BHLxsErv.js";import{R as m}from"./zIndexSlice-DuDl7J_K.js";import{C as p}from"./ComposedChart-Bf1UyQri.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-XER1zvc8.js";import{X as f}from"./XAxis-DEjSL58n.js";import{Y as l}from"./YAxis-D-hbpE9o.js";import{R as d}from"./ReferenceDot-BX95X1yG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./RechartsWrapper-DCysvE-S.js";import"./axisSelectors-C11jLlUn.js";import"./viewport-BVg74C6H.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./getTicks-D_KEvp6M.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./Layer-hnLUSUm6.js";import"./Label-B_JJDc6x.js";import"./types-CkIphJwW.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-BS0umqqY.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
