import{R as t}from"./iframe-DTjqbfyA.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DZ3R_LFj.js";import{B as p}from"./BarChart-D3DjW_vd.js";import{X as l}from"./XAxis-BU1--wtX.js";import{Y as h}from"./YAxis-YvFBlW73.js";import{B as x}from"./Brush-Ih1UhiRU.js";import{B as c}from"./Bar-B3uThYV0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0kn444V.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BH7Cg4qa.js";import"./index-LDx_8Z0R.js";import"./index-6jtCpV-g.js";import"./RechartsWrapper-3eP4JisM.js";import"./axisSelectors-Dk16JoTW.js";import"./polarAxisSelectors-CDlYddKv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BFECewlX.js";import"./index-s3Uo_vET.js";import"./renderedTicksSlice-BZcDGLcD.js";import"./index-cnCypJ2L.js";import"./fillDefinitions-CB0O3QAb.js";import"./CartesianChart-m4MM6kC5.js";import"./chartDataContext-CX0QsHdX.js";import"./CategoricalChart-Oi41I6IO.js";import"./CartesianAxis-h6iFNRUb.js";import"./tags-1ets24TJ.js";import"./Layer-BqqumU-m.js";import"./Text-C61NOu7J.js";import"./ZIndexLayer-BWiT4ygf.js";import"./Label-Co_kfbHj.js";import"./types-C8YB3Rw_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-CiYuMdZM.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BRXz9x4l.js";import"./Rectangle-DLgOogOC.js";import"./useAnimationId-RRJHIbsh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BSswNh50.js";import"./tooltipContext-DExbQSy0.js";import"./ErrorBarContext-aVJ3-1Fv.js";import"./activeStyles-BiUWHHiL.js";import"./SetGraphicalItem-DDLdYaEN.js";import"./getZIndexFromUnknown-Dc0MubeK.js";import"./useEffectiveDataKey-DFq44zXE.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
