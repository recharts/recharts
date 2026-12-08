import{R as e}from"./iframe-xDBaokCP.js";import{R as s}from"./zIndexSlice-BrM1mO7F.js";import{C as p}from"./ComposedChart-CIErSCPf.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-50J1DzrB.js";import{X as d}from"./XAxis-DIameJdd.js";import{Y as l}from"./YAxis-BtnD0pdr.js";import{R as h}from"./ReferenceArea-D38PGuuY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./RechartsWrapper-CFQwLCoz.js";import"./axisSelectors-DFwpXvWA.js";import"./polarAxisSelectors-y5vIoozE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Umeuj8ys.js";import"./index-DUsveqUC.js";import"./index-B_Drr7Vk.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./CartesianAxis-CTzruFJP.js";import"./Layer-Dm7-BIr7.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./Label-BDkBpRjV.js";import"./types-CwYUXJcI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-Bui4CZIZ.js";import"./useAnimationId-CYcau3ig.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,ee={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},te=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
