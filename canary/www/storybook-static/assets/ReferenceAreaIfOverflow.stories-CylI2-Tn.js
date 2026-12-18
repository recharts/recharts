import{R as e}from"./iframe-CxxKI_vE.js";import{R as s}from"./zIndexSlice-B3x-GMNU.js";import{C as p}from"./ComposedChart--trBw1tY.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DXJIzulr.js";import{X as d}from"./XAxis-DPUFoVFM.js";import{Y as l}from"./YAxis-CPz6Ye9M.js";import{R as h}from"./ReferenceArea-xumZoUEX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdWfaGo8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D_6We1WT.js";import"./index-BFXyzy6E.js";import"./index-CBo0_-UO.js";import"./RechartsWrapper-53XTqX1c.js";import"./axisSelectors-gFtuZuPz.js";import"./polarAxisSelectors-m7mGXrox.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CpBjuRnO.js";import"./index-BKp-g8Si.js";import"./renderedTicksSlice-j_BE-NCT.js";import"./index-wkQ9DorS.js";import"./fillDefinitions-B_m0v1by.js";import"./CartesianChart-Cf-B-t_J.js";import"./chartDataContext-CRRnZgkg.js";import"./CategoricalChart-BrT7p9EQ.js";import"./CartesianAxis-QuojV2CP.js";import"./tags-1ets24TJ.js";import"./Layer-Biv6MuJD.js";import"./Text-jIvPJ9SX.js";import"./ZIndexLayer-Cw0ERWQc.js";import"./Label-BClXFDzS.js";import"./types-C5FEuamj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-CBa8RNN6.js";import"./useAnimationId-BME38BFz.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
