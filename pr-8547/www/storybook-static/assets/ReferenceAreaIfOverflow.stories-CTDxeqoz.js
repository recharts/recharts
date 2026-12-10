import{R as e}from"./iframe-y00kDQhc.js";import{R as s}from"./zIndexSlice-CYA5x0sN.js";import{C as p}from"./ComposedChart-DUtywZVX.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Dz3B9neJ.js";import{X as d}from"./XAxis-BlBjDP4u.js";import{Y as l}from"./YAxis-Dd7PaRN1.js";import{R as h}from"./ReferenceArea-DEyBtzm2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjlQy1XI.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-7MKrN8JG.js";import"./index-CLJnXVk0.js";import"./index-44KXQ37c.js";import"./RechartsWrapper-emBI0-Ho.js";import"./axisSelectors-CEiXX9nu.js";import"./polarAxisSelectors-C0S7ag_k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMr-C4v6.js";import"./index-ksvaMRaO.js";import"./renderedTicksSlice-B4cWE4qW.js";import"./index-DUjLas4X.js";import"./fillDefinitions-DluJmX4f.js";import"./CartesianChart-BKY6vf8H.js";import"./chartDataContext-BpAWZtnS.js";import"./CategoricalChart-D5dWf_YO.js";import"./CartesianAxis-BfP3UKap.js";import"./tags-1ets24TJ.js";import"./Layer-KRqANZIK.js";import"./Text-CU0s-e6O.js";import"./ZIndexLayer-45X_ac1L.js";import"./Label-DLYkiHrj.js";import"./types-CWvpweis.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-QzMBafEc.js";import"./useAnimationId-dDnujlMZ.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
