import{R as e}from"./iframe-W7Q1ZYjc.js";import{R as s}from"./zIndexSlice-BPKllCDM.js";import{C as p}from"./ComposedChart-Ddx4e6xj.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-tXAznTIX.js";import{X as d}from"./XAxis-BjNFCLW4.js";import{Y as l}from"./YAxis-DnXiRJwp.js";import{R as h}from"./ReferenceArea-BhKYlhJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpD7DWIQ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CXC9j9cf.js";import"./index-DmcpjPkE.js";import"./index-BQ_1GRMT.js";import"./RechartsWrapper-BTffVlQR.js";import"./axisSelectors-C9ssCWuX.js";import"./polarAxisSelectors-_HKpLUVq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B1N6fq36.js";import"./index-B_Mi1lMf.js";import"./renderedTicksSlice-D1PNXWtt.js";import"./index-TdOVFMM3.js";import"./fillDefinitions-CUtL_5tI.js";import"./CartesianChart-DHaVVeAF.js";import"./chartDataContext-D7TS-6sn.js";import"./CategoricalChart-SAZPNFzC.js";import"./CartesianAxis-CsHp1NDi.js";import"./tags-1ets24TJ.js";import"./Layer-B2133daG.js";import"./Text-CoZd8uzj.js";import"./ZIndexLayer-D-wCqNeV.js";import"./Label-BbUGnVZB.js";import"./types-Cs8LM5L_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-C4M_tEuY.js";import"./useAnimationId-PRrp8teP.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
