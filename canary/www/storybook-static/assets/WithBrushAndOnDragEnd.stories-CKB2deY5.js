import{R as t}from"./iframe-B_NmAODX.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-ClRJZ3Mt.js";import{B as p}from"./BarChart-DzKqGyJA.js";import{X as l}from"./XAxis-CcXOGxhd.js";import{Y as h}from"./YAxis-Co9zJmRx.js";import{B as x}from"./Brush-D_NuubPm.js";import{B as c}from"./Bar-B2HNVL2w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./RechartsWrapper-BEpoXhiC.js";import"./axisSelectors-SV2IKpms.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-73QvUf73.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./CartesianAxis-Bw61PZO-.js";import"./Layer-BEMo-E78.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./Label-BJsND3OJ.js";import"./types--ZMhxn0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CiwmXCqG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-_Ag5h-uk.js";import"./useAnimationId-Dd8zO8vN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./tooltipContext-CZpxgb0D.js";import"./ErrorBarContext-BF79HnbU.js";import"./activeStyles-BWi4cPw7.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./getZIndexFromUnknown-D49W7Y8b.js";import"./useEffectiveDataKey-CrzFZ-dC.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./omit-IMdJzXAN.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
