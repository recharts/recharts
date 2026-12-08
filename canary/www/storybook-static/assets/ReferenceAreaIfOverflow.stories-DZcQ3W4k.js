import{R as e}from"./iframe-CvifQDQa.js";import{R as s}from"./zIndexSlice-74eU9NoM.js";import{C as p}from"./ComposedChart-B05SXfSm.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-B0siIEhN.js";import{X as d}from"./XAxis-oUSHurYG.js";import{Y as l}from"./YAxis-CJaX5UL8.js";import{R as h}from"./ReferenceArea-B2zFge90.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DvPHE4d3.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-E3yut_6-.js";import"./index-CMpQ1vlw.js";import"./index-CrPCct7N.js";import"./RechartsWrapper-BsWbf1kN.js";import"./axisSelectors-DIsV9_Vo.js";import"./polarAxisSelectors-sRSZFFXk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dp9n7DnG.js";import"./index-CB9zcqbk.js";import"./renderedTicksSlice-BfJFkb10.js";import"./index-BaZE-q13.js";import"./fillDefinitions-DYDI8_8a.js";import"./CartesianChart-BS1sWc5K.js";import"./chartDataContext-D61CwNQ4.js";import"./CategoricalChart-nDgxYejw.js";import"./CartesianAxis-D0RV0HdP.js";import"./Layer-C6rakRxB.js";import"./Text-g59fmG5K.js";import"./ZIndexLayer-B5w1Wv10.js";import"./Label-BF_MPhc4.js";import"./types-BDNY6RKp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-CcywIyRQ.js";import"./useAnimationId-BBxDrCxb.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,ee={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},te=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,te as __namedExportsOrder,ee as default};
