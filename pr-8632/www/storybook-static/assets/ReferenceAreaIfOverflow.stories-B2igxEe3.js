import{R as e}from"./iframe-zN14JrNE.js";import{R as s}from"./zIndexSlice-OhZdp9Nr.js";import{C as p}from"./ComposedChart-CUWkCOD7.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-D-QMWhEr.js";import{X as d}from"./XAxis-6c-6Fx1r.js";import{Y as l}from"./YAxis-B14TZKBY.js";import{R as h}from"./ReferenceArea-CqeARjyt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./RechartsWrapper-CxyVY5Sf.js";import"./axisSelectors-rvfV3LgQ.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./Layer-CkSQeF9K.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./Label-CMMhgTcs.js";import"./types-s5GvO1EN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-Dc974r7R.js";import"./useAnimationId-DBmrxtDl.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
