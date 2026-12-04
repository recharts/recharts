import{R as t}from"./iframe-WYSJ9bia.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CnN3D3GI.js";import{B as p}from"./BarChart-DZqJlnj8.js";import{X as l}from"./XAxis-BlNIYg6R.js";import{Y as h}from"./YAxis-B1jKAbFD.js";import{B as x}from"./Brush-CgX0LXX0.js";import{B as c}from"./Bar-DCnvsEVb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU6OFE-Z.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C4d_7vbZ.js";import"./index-C2C4RDID.js";import"./index-CTl9NIhQ.js";import"./RechartsWrapper-4zbmDVBs.js";import"./axisSelectors-B_IGqS8z.js";import"./polarAxisSelectors-DMN-Cedq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk8hrBJD.js";import"./index-CG7lzNeI.js";import"./index-DshqwfsU.js";import"./renderedTicksSlice-CCZ4FoNc.js";import"./index-D5wupcAF.js";import"./fillDefinitions-C7s3Z_Pd.js";import"./CartesianChart-CJJdIfCy.js";import"./chartDataContext-D5Xc0yc5.js";import"./CategoricalChart-BL3JjEPx.js";import"./CartesianAxis-BQUCrPX6.js";import"./Layer-Dw9sFHlh.js";import"./Text-CmGpxMHa.js";import"./ZIndexLayer-BbC25w-J.js";import"./Label-DU5UJjdw.js";import"./types-DYNtjAcZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-DTAxQ-ET.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CiEd9LKY.js";import"./useAnimationId-C12Jz33I.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-A8PuUCYz.js";import"./tooltipContext-BUSgHYUh.js";import"./ErrorBarContext-C7Ph0WCl.js";import"./activeStyles-KAUMzBHJ.js";import"./SetGraphicalItem-CIk1VDpr.js";import"./getZIndexFromUnknown-CfzOaU87.js";import"./useEffectiveDataKey-1Ifbffdh.js";import"./useZoomAwareAnimation-CaWKNtBg.js";import"./omit-SRSJiiQK.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
