import{R as t}from"./iframe-BfRGPKLQ.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Bu-NM4GC.js";import{B as p}from"./BarChart-D56qRZgP.js";import{X as l}from"./XAxis-TuDhkEOP.js";import{Y as h}from"./YAxis-C7vXWeFp.js";import{B as x}from"./Brush-Bu1M3t7M.js";import{B as c}from"./Bar-BxInEB9a.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./RechartsWrapper-BqMTOqeH.js";import"./axisSelectors-Bsx-xvtO.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./Layer-Bz2xmqrs.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./Label-C8AXV86s.js";import"./types-DyXSNauQ.js";import"./getTicks-BwWk7RBL.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-Bu66-Sfj.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DQgJ28as.js";import"./Rectangle-D-DRlKka.js";import"./useAnimationId-CtIpsBFP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./tooltipContext-2bN7Sfd9.js";import"./ErrorBarContext-thBd6akJ.js";import"./activeRowSelectors-Ct_l6xDz.js";import"./activeStyles-BihZL2yT.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./combineBarPosition-DlXFKurK.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
