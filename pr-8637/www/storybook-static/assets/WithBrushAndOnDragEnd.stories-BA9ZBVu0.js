import{R as t}from"./iframe-pw1FC4AW.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-iAouLKh8.js";import{B as p}from"./BarChart-8G6CWyan.js";import{X as l}from"./XAxis-C47YMdzH.js";import{Y as h}from"./YAxis-BhMVQFTj.js";import{B as x}from"./Brush-D-YVZtlJ.js";import{B as c}from"./Bar-MTUZ4TXt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D83-ev0V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CvVIelmo.js";import"./index-B-UuDP3s.js";import"./index-BDzaDQ2v.js";import"./RechartsWrapper-DXvCsTCA.js";import"./axisSelectors-DNfBD5-_.js";import"./polarAxisSelectors-9nfBHfNI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-wR-m90Nl.js";import"./index-DirF9xsC.js";import"./renderedTicksSlice-BId3UrBn.js";import"./index-BhjOxBE8.js";import"./fillDefinitions-C1zvqsVP.js";import"./CartesianChart-7BllOkG7.js";import"./chartDataContext-fimPRh_C.js";import"./CategoricalChart-CjiVRipi.js";import"./CartesianAxis-COJWtDPl.js";import"./tags-1ets24TJ.js";import"./Layer-okuTi_Y_.js";import"./Text-DuGs21c0.js";import"./ZIndexLayer-D8k3nAZu.js";import"./Label-CA2xSrLT.js";import"./types-CfIWvhfq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BEqJ4T0U.js";import"./Rectangle-DZt1K44S.js";import"./useAnimationId-DvTKiKYc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CydntjuP.js";import"./tooltipContext-BenijHCv.js";import"./ErrorBarContext-Bmu0QTgC.js";import"./activeStyles-7Vv16Agk.js";import"./SetGraphicalItem-BYc-T66b.js";import"./getZIndexFromUnknown-BXO7Pz5Z.js";import"./useEffectiveDataKey-D2K9xkrF.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
