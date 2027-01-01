import{R as e}from"./iframe-BJZhRsyv.js";import{R as a}from"./zIndexSlice-C36yjPLH.js";import{C as p}from"./ComposedChart-CUFnkTcr.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Ck-wt9U3.js";import{X as f}from"./XAxis-Ci-fO--U.js";import{Y as l}from"./YAxis-CxMrTe1N.js";import{L as d}from"./Line-LTOAQ_GH.js";import{R as h}from"./ReferenceLine-rmWUwv2i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdQysUw-.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CVlviJTJ.js";import"./index-B2VYQxGA.js";import"./index-DUgek9zJ.js";import"./RechartsWrapper-BfO54eN0.js";import"./axisSelectors-CJ9ekwVw.js";import"./viewport-D0uYmcel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D_rHVzk7.js";import"./index-CmWgBNAu.js";import"./renderedTicksSlice-D-CVZSFd.js";import"./index-CS5MT2bH.js";import"./fillDefinitions-Bd9iCntV.js";import"./CartesianChart-BjBr9hQD.js";import"./chartDataContext-DMvCyWgw.js";import"./CategoricalChart-DahoFsJL.js";import"./getTicks-Bw0pKRoe.js";import"./Text-BxdeqI6U.js";import"./ZIndexLayer-CkUF7nW3.js";import"./CartesianAxis-b49qkUUs.js";import"./tags-1ets24TJ.js";import"./Layer-CjPbiK0t.js";import"./Label-CrIJNSNW.js";import"./types-DsUcbWsm.js";import"./zoomAnimationRegistry-a6o5zbrv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BBOoFadH.js";import"./step-6TQ9rSno.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CY4FKmMP.js";import"./dataEntryStyles-B7murptv.js";import"./ActivePoints-E5iKfVPa.js";import"./Dot-wYYtqTU_.js";import"./Symbols-Bdt7pA3g.js";import"./symbol-vRnFI3FC.js";import"./activeStyles-CXQDFgPL.js";import"./ErrorBarContext-D9KKlgpL.js";import"./SetGraphicalItem-B4qtj8f1.js";import"./useIsDotOffScreen-CtsanVZj.js";import"./ActiveShapeUtils-CD0ahvdE.js";import"./useEffectiveDataKey-B0AzYyqH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
