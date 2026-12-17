import{R as e}from"./iframe-C0Dr-xeS.js";import{R as a}from"./zIndexSlice-DqNjtlfM.js";import{C as p}from"./ComposedChart-BvxfNSuL.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CAgxW1zO.js";import{X as f}from"./XAxis-BWFTQxv5.js";import{Y as l}from"./YAxis-BEvAG5VJ.js";import{L as d}from"./Line-BVWVqmn0.js";import{R as h}from"./ReferenceLine-BjQWNIY5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqIZ1f0u.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFUwjESh.js";import"./index-fc1604rH.js";import"./index-DmeYf8Vd.js";import"./RechartsWrapper-DmjlGAzM.js";import"./axisSelectors-C9X2ruZL.js";import"./polarAxisSelectors-B2WgURzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cdg9XRwq.js";import"./index-ClTbbk4v.js";import"./renderedTicksSlice-BxbyLhP9.js";import"./index-DcRNypYp.js";import"./fillDefinitions-BoKwb7nw.js";import"./CartesianChart-NOLWZRKn.js";import"./chartDataContext-BFhV8DRB.js";import"./CategoricalChart-D3UfhiRv.js";import"./CartesianAxis-BCScKCVS.js";import"./tags-1ets24TJ.js";import"./Layer-O9VdCETf.js";import"./Text-k9nZ9x4C.js";import"./ZIndexLayer-CMSpEAnv.js";import"./Label-hhWKUbC4.js";import"./types-CTl1KLFE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CnEoGUdQ.js";import"./Curve-DkZC32a2.js";import"./step-CtiMTeuA.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DLmGEsoY.js";import"./dataEntryStyles-qpseXkWd.js";import"./ActivePoints-Dgj4EZB3.js";import"./Dot-DhewMIuG.js";import"./activeStyles-CMqSMsBr.js";import"./Symbols-DFm6YPUU.js";import"./symbol-BJqMHcEm.js";import"./ErrorBarContext-FIweFnGH.js";import"./SetGraphicalItem--_gHuo-t.js";import"./ActiveShapeUtils-9uhqBnvM.js";import"./useEffectiveDataKey-KRLXfE67.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
