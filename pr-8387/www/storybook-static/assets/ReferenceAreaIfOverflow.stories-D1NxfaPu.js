import{R as e}from"./iframe-DRblg1iq.js";import{R as s}from"./zIndexSlice-1VNgfiIx.js";import{C as p}from"./ComposedChart-C3PcNlH1.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-iTRkMlaV.js";import{X as d}from"./XAxis-BrIfy6z3.js";import{Y as l}from"./YAxis-BApvokkp.js";import{R as h}from"./ReferenceArea-uhZEumDN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./RechartsWrapper-B1ZBzOhL.js";import"./axisSelectors-DgmEbWqt.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFIb94Z1.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./CartesianAxis-DKZ4E9d3.js";import"./Layer-hCAerq6S.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./Label-B-XJfpdf.js";import"./types-DrJEMYa8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle--5G_Tj_x.js";import"./useAnimationId-DEKjjded.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
