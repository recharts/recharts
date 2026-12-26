import{R as e}from"./iframe-DPQ5UBaw.js";import{R as s}from"./zIndexSlice-DXCU_Fn3.js";import{C as p}from"./ComposedChart-BNyADgYJ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Bq-L5d6n.js";import{X as d}from"./XAxis-7j6Laq7S.js";import{Y as l}from"./YAxis-C-tDQwHV.js";import{R as h}from"./ReferenceArea-CSisLwtu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./RechartsWrapper-CzCS7Yar.js";import"./axisSelectors-CX0fNggw.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./Layer-BlfzndS4.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./Label-B4wA1PLO.js";import"./types-ULSKGxF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-CDjVBko2.js";import"./useAnimationId-MG0dWfhn.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
