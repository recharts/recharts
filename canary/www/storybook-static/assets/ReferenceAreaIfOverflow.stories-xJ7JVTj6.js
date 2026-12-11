import{R as e}from"./iframe-DCqZv1mD.js";import{R as s}from"./zIndexSlice-BPWzJXJX.js";import{C as p}from"./ComposedChart-CWbEelkK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-BxLZc823.js";import{X as d}from"./XAxis-D1dDev4d.js";import{Y as l}from"./YAxis-Dz_QcYJL.js";import{R as h}from"./ReferenceArea-cTS_9u9k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./RechartsWrapper-BQNZxPYn.js";import"./axisSelectors-DKexpeJ7.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6R_yrG4V.js";import"./index-zWwYEWBT.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./CartesianAxis-DARtbG8i.js";import"./tags-1ets24TJ.js";import"./Layer-CV1i_0xO.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./Label-CxDFKGX8.js";import"./types-Co7EsoIu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-B2ZAs4TF.js";import"./useAnimationId-5g03nuKF.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
