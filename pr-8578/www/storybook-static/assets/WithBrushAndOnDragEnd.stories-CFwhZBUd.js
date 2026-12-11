import{R as t}from"./iframe-BEGKlIO_.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BRs4IkVV.js";import{B as p}from"./BarChart-CviBPDj8.js";import{X as l}from"./XAxis-CVyMCMXl.js";import{Y as h}from"./YAxis-B0DSs-ud.js";import{B as x}from"./Brush-BOfCXxK3.js";import{B as c}from"./Bar-DNMpnE9D.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./RechartsWrapper-DNGuAdaw.js";import"./axisSelectors-UFlVK4DI.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./Layer-ChirSrg-.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./Label-DFw6j8cP.js";import"./types-BWgV5Wry.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BMvQ898V.js";import"./Rectangle-B02pouTK.js";import"./useAnimationId-SA_uEYq1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./tooltipContext-srilM0sz.js";import"./ErrorBarContext-j_jS2hQr.js";import"./activeStyles-Dn5-kupk.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./getZIndexFromUnknown-4nGLLTYP.js";import"./useEffectiveDataKey-B0joIjHg.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
