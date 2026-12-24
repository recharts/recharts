import{R as e}from"./iframe-CI4iyica.js";import{R as s}from"./zIndexSlice-qOJEUn39.js";import{C as p}from"./ComposedChart-DykZU-wq.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-DLEjtoKH.js";import{X as d}from"./XAxis-CINE8Eoi.js";import{Y as l}from"./YAxis-DjSBV_vL.js";import{R as h}from"./ReferenceArea-B0vnCBwo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-srhr2y0C.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dw5ZW75S.js";import"./index-C820_adH.js";import"./index-CIw3czyz.js";import"./RechartsWrapper-ZbS26mdM.js";import"./axisSelectors-ox5R-0yr.js";import"./polarAxisSelectors-DyMBQ1Fp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BC6qPvh3.js";import"./index-CFjfEa6Y.js";import"./renderedTicksSlice-AFoRVC8a.js";import"./index-D4PT38uQ.js";import"./fillDefinitions-UiuDyAT5.js";import"./CartesianChart-CKnCa6w0.js";import"./chartDataContext-Be4msZ70.js";import"./CategoricalChart-CbGDyGXO.js";import"./CartesianAxis-Bh1hB0_l.js";import"./tags-1ets24TJ.js";import"./Layer-BpvT4k6Z.js";import"./Text-D5Ex4cOd.js";import"./ZIndexLayer-Ci2K6qeh.js";import"./Label-Kyz10qCs.js";import"./types-u9rwuA6s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-P5KkurTz.js";import"./useAnimationId-BaecgGHD.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
