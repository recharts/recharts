import{R as e}from"./iframe-BXcSzLAx.js";import{R as s}from"./zIndexSlice-KMNx82eO.js";import{C as p}from"./ComposedChart-iw1IMdZY.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Czu74ifn.js";import{X as d}from"./XAxis-S9ghhAcd.js";import{Y as l}from"./YAxis-XjYeifD0.js";import{R as h}from"./ReferenceArea-CQQCUQwm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./RechartsWrapper-CMhpovKc.js";import"./axisSelectors-CxZrvSMu.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./CartesianAxis-nW3g4Afv.js";import"./tags-1ets24TJ.js";import"./Layer-FnykxLRU.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./Label-47J30V5t.js";import"./types-vhLeJWxK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-DFchH5gE.js";import"./useAnimationId-DbBbv8xg.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
