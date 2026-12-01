import{R as t}from"./iframe-DuMxf9BY.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CtOIE1U8.js";import{B as p}from"./BarChart-yz4AKWdM.js";import{X as l}from"./XAxis-BQEX7Eb-.js";import{Y as h}from"./YAxis-Btb3LKUr.js";import{B as x}from"./Brush-CSPYix72.js";import{B as c}from"./Bar-BHW-q-jh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./RechartsWrapper-C5vdSHEx.js";import"./axisSelectors-D5Ld9rmy.js";import"./polarAxisSelectors-DadAlXDW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-_P-Pys1I.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./CartesianAxis-DybUcu3E.js";import"./Layer-D6B-iLdp.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./Label-BugEkvzf.js";import"./types-DmtJJIng.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-7WQm50HX.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-R1hEJ9AX.js";import"./useAnimationId-BJ20lCOO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./tooltipContext-6SSgSrYs.js";import"./ErrorBarContext-B49eFaYH.js";import"./activeStyles-B2xcGa0r.js";import"./SetGraphicalItem-CV0NODno.js";import"./getZIndexFromUnknown-CVfKGRuM.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./omit-CwrM4VNE.js";import"./isArguments-yB-y1yaH.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
