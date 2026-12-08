import{R as e}from"./iframe-CGs80pCS.js";import{R as s}from"./zIndexSlice-DEyeiDMi.js";import{C as p}from"./ComposedChart-BZBFZTS5.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-nrTNZj2Q.js";import{X as d}from"./XAxis-CSl9URwm.js";import{Y as l}from"./YAxis-CZaMvbP8.js";import{R as h}from"./ReferenceArea-uK3uXtUH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./RechartsWrapper-BIGuByqD.js";import"./axisSelectors-DJCFMj8s.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BohpNmMC.js";import"./index-BuRYu_Fl.js";import"./index-BUv11hwR.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./CartesianAxis-42gomfHr.js";import"./Layer-DEw5ZKEv.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./Label-BpPoOZgK.js";import"./types-BH2OR6Ix.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-ZWu6rvSW.js";import"./useAnimationId-D-47MHs4.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,ee={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},te=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
