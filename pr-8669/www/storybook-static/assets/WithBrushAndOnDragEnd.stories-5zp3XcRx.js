import{R as t}from"./iframe-Dtz36kF9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C95KQRU9.js";import{B as p}from"./BarChart-CxB32Zpq.js";import{X as l}from"./XAxis-B-xvXGUK.js";import{Y as h}from"./YAxis-Bd7oftid.js";import{B as x}from"./Brush-DMtanLeL.js";import{B as c}from"./Bar-Szoya1uc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./RechartsWrapper-C7riDdME.js";import"./axisSelectors-C2UrAbNp.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./CartesianAxis-CRok0_r_.js";import"./tags-1ets24TJ.js";import"./Layer-Bl7Z3srU.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./Label-D07Ib0Ee.js";import"./types-CoLVgk8-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CqDuDljr.js";import"./Rectangle-DWC32nDm.js";import"./useAnimationId-D_fR_hfZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dq4PvioY.js";import"./tooltipContext-WrvhojDe.js";import"./ErrorBarContext-BHgvkLEH.js";import"./activeStyles-CNK976MB.js";import"./SetGraphicalItem-Clx_uoaH.js";import"./getZIndexFromUnknown-CKqHP_jl.js";import"./useEffectiveDataKey-gPqQk3nn.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
