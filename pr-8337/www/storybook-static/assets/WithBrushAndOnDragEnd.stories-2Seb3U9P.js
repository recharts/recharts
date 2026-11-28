import{R as t}from"./iframe-DH3RJcHd.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CG27LI3b.js";import{B as p}from"./BarChart-ZCVZIx8s.js";import{X as l}from"./XAxis-BVRlEKwL.js";import{Y as h}from"./YAxis-BQTpFtN5.js";import{B as x}from"./Brush-ChAyjWjz.js";import{B as c}from"./Bar-ckmaDuKW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dal177Zv.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DbIt4ahr.js";import"./index-BnkHnNQ8.js";import"./index-BXYaPA1-.js";import"./RechartsWrapper-BjTM2veI.js";import"./axisSelectors-C7ljRB99.js";import"./polarAxisSelectors-BBz2k2LV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Ddbi3Gz0.js";import"./index-BEshHnD8.js";import"./index-Ce9M9HA9.js";import"./renderedTicksSlice-Dscrx8Mj.js";import"./index-Cs7MR0m0.js";import"./fillDefinitions-m4wFbHsR.js";import"./CartesianChart-HDfUEmai.js";import"./chartDataContext-CkQE2VBQ.js";import"./CategoricalChart-BVtkoOaw.js";import"./CartesianAxis-VD4BSmY1.js";import"./Layer-DDIEv7eb.js";import"./Text-a0WSZrfg.js";import"./ZIndexLayer-D_1ArbH6.js";import"./Label-BvpaV5nM.js";import"./types-DLLJ5ijs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BWzcbeSc.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BMhSd423.js";import"./useAnimationId-lRIGQtsk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fMQV70Wb.js";import"./tooltipContext-CMyEq0tH.js";import"./ErrorBarContext-C5VgpRDI.js";import"./activeStyles-kMZiZ_xM.js";import"./SetGraphicalItem-tNoBMldf.js";import"./getZIndexFromUnknown-C_8joXKm.js";import"./useEffectiveDataKey-BCL5SklG.js";import"./omit-D7l6yDiP.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
