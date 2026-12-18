import{R as e}from"./iframe-CxxKI_vE.js";import{R as m}from"./zIndexSlice-B3x-GMNU.js";import{C as s}from"./ComposedChart--trBw1tY.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DXJIzulr.js";import{X as f}from"./XAxis-DPUFoVFM.js";import{Y as l}from"./YAxis-CPz6Ye9M.js";import{R as d}from"./ReferenceDot-eTqzU0CQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./RechartsWrapper-53XTqX1c.js";import"./axisSelectors-gFtuZuPz.js";import"./polarAxisSelectors-m7mGXrox.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./Layer-Biv6MuJD.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./Label-BClXFDzS.js";import"./types-C5FEuamj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-f8XvM9Mt.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
