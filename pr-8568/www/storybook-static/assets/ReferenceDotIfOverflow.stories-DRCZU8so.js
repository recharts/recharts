import{R as e}from"./iframe-Cd3IroW9.js";import{R as m}from"./zIndexSlice-OZxzAI_J.js";import{C as s}from"./ComposedChart-fylfHklR.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BpfuJIHO.js";import{X as f}from"./XAxis-DHbE7yYL.js";import{Y as l}from"./YAxis-DtR5Nbwm.js";import{R as d}from"./ReferenceDot-BMZn0Do9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CcL6yZxX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-lNLGqcr8.js";import"./index-BOCrBFrL.js";import"./index-BW7oQl1N.js";import"./RechartsWrapper-DaX_7MM9.js";import"./axisSelectors-u_sVkHV_.js";import"./polarAxisSelectors-g-1zm_33.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dt8EMGkE.js";import"./index-DZxnSg28.js";import"./renderedTicksSlice-6F3og6JS.js";import"./index-ClVqSlcH.js";import"./fillDefinitions-BDm50gdl.js";import"./CartesianChart-_rWp_ydX.js";import"./chartDataContext-DK--kmsR.js";import"./CategoricalChart-B0rBY0ia.js";import"./CartesianAxis--kyVUkLs.js";import"./tags-1ets24TJ.js";import"./Layer-DamsfFTk.js";import"./Text-CkAAoveM.js";import"./ZIndexLayer-Cr808BZS.js";import"./Label-Cug3oAzD.js";import"./types-C8Y1cOWE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CzR2eqHT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
