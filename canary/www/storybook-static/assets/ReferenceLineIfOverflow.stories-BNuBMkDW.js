import{R as e}from"./iframe-FppEV80T.js";import{R as a}from"./zIndexSlice-4ODhhyqZ.js";import{C as p}from"./ComposedChart-QY2wcDuc.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D8NhUiBo.js";import{X as f}from"./XAxis-BlkSF5cB.js";import{Y as l}from"./YAxis-4-UfZbzR.js";import{L as d}from"./Line-BwehBRFg.js";import{R as h}from"./ReferenceLine-DXtRTz9g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CHqAPZW0.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DV7o1pMv.js";import"./index-k-VVBh8x.js";import"./index-C5mFD7Tz.js";import"./RechartsWrapper-BobSd1TD.js";import"./axisSelectors-BWQtFpeL.js";import"./viewport-B4aPPLXN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D1WhwLM0.js";import"./index-DLGoMHb1.js";import"./renderedTicksSlice--2WoD8On.js";import"./index-Dsx25XuI.js";import"./fillDefinitions-CHAbJleQ.js";import"./CartesianChart-OoZ4rzEB.js";import"./chartDataContext-DdpnJkT-.js";import"./CategoricalChart-DlNeZrN1.js";import"./getTicks-B6locHyC.js";import"./Text-CajZn3J_.js";import"./ZIndexLayer-CUOyFvzE.js";import"./CartesianAxis-VCXyr154.js";import"./tags-1ets24TJ.js";import"./Layer-DbycnmHj.js";import"./Label-Dslnqrll.js";import"./types-DckNDSfl.js";import"./zoomAnimationRegistry-Dd7GPkaX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BkpinkXS.js";import"./step-Dc66dt-j.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BWlOWJPD.js";import"./dataEntryStyles-CV1fx7B5.js";import"./ActivePoints-RB8qjm6G.js";import"./Dot-Cj14JMr4.js";import"./Symbols-c1-VNvia.js";import"./symbol-CAapQOfq.js";import"./activeStyles-D35ap-91.js";import"./ErrorBarContext-zlGVc4JM.js";import"./SetGraphicalItem-0YXqP8N0.js";import"./useIsDotOffScreen-BBC0zDeQ.js";import"./ActiveShapeUtils-BN48Q5bY.js";import"./useEffectiveDataKey-CY-0So-4.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
