import{R as e}from"./iframe-BvGHkup2.js";import{R as s}from"./zIndexSlice-BINtkx3K.js";import{C as p}from"./ComposedChart-BlVa1U95.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-NOpfisLp.js";import{X as d}from"./XAxis-BKw4eDhf.js";import{Y as l}from"./YAxis-CxhotR8h.js";import{R as h}from"./ReferenceArea-B3kPY2JN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZ4U9fE9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CBK8kW52.js";import"./index-C0nwlgRz.js";import"./index-C8F4uwsw.js";import"./RechartsWrapper-BGXi_px_.js";import"./axisSelectors-BJT7H4_l.js";import"./polarAxisSelectors-BhwwkUxx.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DieDnYAF.js";import"./index-CNz-YkFC.js";import"./renderedTicksSlice-B_FuVosc.js";import"./index-B4baU4AU.js";import"./fillDefinitions-C3Faix98.js";import"./CartesianChart-eNtA-rs3.js";import"./chartDataContext-d6N_KQt-.js";import"./CategoricalChart-DSb1brjI.js";import"./CartesianAxis-CK2s0UM9.js";import"./Layer-CJy1a1aZ.js";import"./Text-BZdRNPF_.js";import"./ZIndexLayer-4HYabSFe.js";import"./Label-9aD-kQ5V.js";import"./types-BceUJtiK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Rectangle-OqJUGBP-.js";import"./useAnimationId-0S5hWBb2.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
