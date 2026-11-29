import{R as t}from"./iframe-Ci0SbxL1.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Dc5NTPb-.js";import{B as p}from"./BarChart-D2OSLAge.js";import{X as l}from"./XAxis-lXVpcdL_.js";import{Y as h}from"./YAxis-DrfK8opl.js";import{B as x}from"./Brush-BhRsR2lD.js";import{B as c}from"./Bar-DRIkpR6P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./RechartsWrapper-BbzhZTQk.js";import"./axisSelectors-Icf_7UbH.js";import"./polarAxisSelectors-QgW26bOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CJgxpDQ6.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./chartDataContext-BSNlWD0r.js";import"./CategoricalChart-BKLDMkO5.js";import"./CartesianAxis-KXIh7UdN.js";import"./Layer-p1PR4-xs.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./Label-BJgiJaqx.js";import"./types-B-KzsPJL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-C_lEgU9m.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DFNtr00H.js";import"./useAnimationId-DiF8E3eS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./tooltipContext-Bb-oxe9a.js";import"./ErrorBarContext-FaOTdZHF.js";import"./activeStyles-BRiCUxeh.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./getZIndexFromUnknown-BtJar7vT.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./omit-EvWeDx20.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
