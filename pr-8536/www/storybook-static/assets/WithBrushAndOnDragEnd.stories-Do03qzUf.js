import{R as t}from"./iframe-DdNTVySf.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B75EmlFU.js";import{B as p}from"./BarChart-CLexKV51.js";import{X as l}from"./XAxis-CC_E6ZTb.js";import{Y as h}from"./YAxis-CCONlRzD.js";import{B as x}from"./Brush-CH2hxd__.js";import{B as c}from"./Bar-DsyyhNvP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWh86op4.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-vaxQUMJJ.js";import"./index-BZt-x17V.js";import"./index-ChwFoEmJ.js";import"./RechartsWrapper-DDcnYx5T.js";import"./axisSelectors-DWS6TQ7j.js";import"./polarAxisSelectors-nyF1VozD.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DnapfXhe.js";import"./index-Bg9H7kj0.js";import"./renderedTicksSlice-BCUQiGlZ.js";import"./index-or_NA0NR.js";import"./fillDefinitions-Cqc1Y-sB.js";import"./CartesianChart-B7LcaA2Z.js";import"./chartDataContext-DHAEZ5am.js";import"./CategoricalChart-j-CZBfiB.js";import"./CartesianAxis-YapXOHVW.js";import"./tags-1ets24TJ.js";import"./Layer-CJYG2dm4.js";import"./Text-B4QiGuBt.js";import"./ZIndexLayer-D-YL8Oac.js";import"./Label-dP-Z6EDH.js";import"./types--KO_cG4f.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CWGipcp_.js";import"./Rectangle-CjQqSfqD.js";import"./useAnimationId-CWtjqqtC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C87CFS_M.js";import"./tooltipContext-BvCm3nx9.js";import"./ErrorBarContext-DJ8t2Fpn.js";import"./activeStyles-Be80dC9R.js";import"./SetGraphicalItem-BEN8N4-p.js";import"./getZIndexFromUnknown-DwLFM8n7.js";import"./useEffectiveDataKey-BhwIma1g.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
