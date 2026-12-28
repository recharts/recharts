import{R as e}from"./iframe-ClyQm9Hu.js";import{R as m}from"./zIndexSlice-DfMt2igK.js";import{C as p}from"./ComposedChart-h5XJDKgC.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CJk052AQ.js";import{X as f}from"./XAxis-CcNUqOS1.js";import{Y as l}from"./YAxis-PLDxn9zD.js";import{R as d}from"./ReferenceDot-DaMRkzIh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./RechartsWrapper-CVhhxEIN.js";import"./axisSelectors-C0NxymxZ.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./getTicks-BJ3-elpJ.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./Layer-D7GVbr9D.js";import"./Label-D7MPh_ik.js";import"./types-ByTpv0Jb.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-yIDEaPPc.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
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
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
