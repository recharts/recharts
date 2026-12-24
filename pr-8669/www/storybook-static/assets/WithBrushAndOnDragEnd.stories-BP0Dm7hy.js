import{R as t}from"./iframe-CwsNxmqp.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Bet5-533.js";import{B as p}from"./BarChart-CGKrBznp.js";import{X as l}from"./XAxis-kKshXMy2.js";import{Y as h}from"./YAxis-DhwDMNAF.js";import{B as x}from"./Brush-DoDuIlLf.js";import{B as c}from"./Bar-DdkQuqR3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BEGYkCFm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSX9O_lf.js";import"./index-CW9TbRYx.js";import"./index-DCwtMkIS.js";import"./RechartsWrapper-DJ0P2tTj.js";import"./axisSelectors-Bu-3ZX6A.js";import"./polarAxisSelectors-D_4dMlMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUGRH3z5.js";import"./index-DnvgSXjb.js";import"./renderedTicksSlice-D9foTX8b.js";import"./index-CCwEp19N.js";import"./fillDefinitions-BdDgrdoh.js";import"./CartesianChart-CUWXOcvB.js";import"./chartDataContext-qPuo3vAH.js";import"./CategoricalChart-BXXl57wF.js";import"./CartesianAxis-Do7B4yow.js";import"./tags-1ets24TJ.js";import"./Layer-Bg0vYxu6.js";import"./Text-DGU9orW5.js";import"./ZIndexLayer-Dy_CANhi.js";import"./Label-DMOA6Iyl.js";import"./types-D6UJqyje.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-z69TdEBw.js";import"./Rectangle-Ocv3yJmM.js";import"./useAnimationId-B4HEqzid.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Rw7S46wD.js";import"./tooltipContext-B-u05z0A.js";import"./ErrorBarContext-CXxAPTUO.js";import"./activeStyles-C1bgIfGu.js";import"./SetGraphicalItem-DaKZDFzT.js";import"./getZIndexFromUnknown-f2bJ7-vf.js";import"./useEffectiveDataKey-D4zvs68Z.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
