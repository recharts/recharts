import{r as g,R as e}from"./iframe-BcqZsjTO.js";import{B as i}from"./Brush-D7JF7ThY.js";import{R as B}from"./zIndexSlice-cfroTAuE.js";import{C as p}from"./ComposedChart-CovMNaZK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-BnIjdAQ_.js";import{L as D}from"./LineChart-B_BWxVwt.js";import{R as m}from"./ReferenceLine-0lcqKR9H.js";import{C as d}from"./CartesianGrid-ByvbVFPH.js";import{X as S}from"./XAxis-CfGiz9fC.js";import{Y as A}from"./YAxis-Dfaz2yO2.js";import{L as R}from"./Legend-rl-a0vdd.js";import{T as w}from"./Tooltip-3tJW7HuV.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-BKsGy2av.js";import"./resolveDefaultProps-B-IXJGFr.js";import"./get-cmkoey9f.js";import"./Text-BbhTjt4c.js";import"./ZIndexLayer-r_BkmvU_.js";import"./index-CFKVC7gg.js";import"./index-BI5DIn_8.js";import"./chartDataContext-D2dV_-Oi.js";import"./axisSelectors-C-lTngRB.js";import"./redux-toolkit.esm-B7ZfOxFW.js";import"./polarAxisSelectors-CE7B_XEZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5qpdJFK.js";import"./fillDefinitions-suK_LkZt.js";import"./RechartsWrapper-CkNHsYL7.js";import"./index-B8x3kL28.js";import"./index-CH8RyzoC.js";import"./renderedTicksSlice-DL_K6Uft.js";import"./index-JFXGPfFk.js";import"./CartesianChart-5hrkxVEv.js";import"./CategoricalChart-D37XK35U.js";import"./getRadiusAndStrokeWidthFromDot-eTm9YtI3.js";import"./Curve-C8N7DgOM.js";import"./types-CfXFSA-T.js";import"./step-BRXIPJjj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BW0rilc7.js";import"./useAnimationId-5bcN8E98.js";import"./dataEntryStyles-DOOr7Nl7.js";import"./Label-DbcpUAKv.js";import"./ActivePoints-BDS898-D.js";import"./Dot-C4-mt3TJ.js";import"./activeStyles-C5sRR6Wp.js";import"./Symbols--l7g9Olq.js";import"./symbol-DLh4Xxdl.js";import"./ErrorBarContext-ru-3GiyE.js";import"./SetGraphicalItem-DjSitlxm.js";import"./ActiveShapeUtils-DCWezKZ0.js";import"./useEffectiveDataKey-C_0nSbll.js";import"./CartesianAxis-Dx_CoslD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-CbyIqNkj.js";import"./uniqBy-DAZ38UFB.js";import"./iteratee-BsIhTxVb.js";import"./isArguments-CdIeqfol.js";import"./Cross-DWFXkiVy.js";import"./Rectangle-AxBKUkVJ.js";import"./util-Dxo8gN5i.js";import"./Sector-BlUnHhCk.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush startIndex={startIndex} endIndex={endIndex} onChange={e => {
            setEndIndex(e.endIndex);
            setStartIndex(e.startIndex);
          }} alwaysShowText />
          </ComposedChart>
        </ResponsiveContainer>
        <input type="number" aria-label="startIndex" value={startIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setStartIndex(num);
      }} />
        <input aria-label="endIndex" value={endIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setEndIndex(num);
      }} />
      </>;
  }
}`,...(x=(C=a.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var E,I,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData} margin={{
      top: 0,
      right: 0,
      left: 0,
      bottom: 0
    }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>;
  }
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>;
  }
}`,...(K=(b=s.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,s as NoChartBrush,o as PanoramicBrush,je as __namedExportsOrder,Fe as default};
