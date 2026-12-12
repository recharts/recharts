import{R as t}from"./iframe-VuE8PTxv.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CcAx_CG2.js";import{B as p}from"./BarChart-DlVkmNDh.js";import{X as l}from"./XAxis-BjPArd9Z.js";import{Y as h}from"./YAxis-ClCtJiBx.js";import{B as x}from"./Brush-BYSUzWsv.js";import{B as c}from"./Bar-BnpGVOu_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./RechartsWrapper-D6l1ngMW.js";import"./axisSelectors-CfyGzjgE.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./CartesianAxis-T239jAvh.js";import"./tags-1ets24TJ.js";import"./Layer-CewIE0jt.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./Label-CHRzII4X.js";import"./types-CPvQ9oYQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BH9jFh2c.js";import"./Rectangle-V-vNC-Fg.js";import"./useAnimationId-92hFpGkc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./tooltipContext-U4d1vnMq.js";import"./ErrorBarContext-BMQf8ZfM.js";import"./activeStyles-Bh0UHTrQ.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./getZIndexFromUnknown-BU-onAIA.js";import"./useEffectiveDataKey-DBEZLmpn.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
