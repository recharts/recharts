import{r as i,R as e}from"./iframe-BANK8_VG.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-DmfdC-Er.js";import{R as C}from"./zIndexSlice-BL0SIUUE.js";import{L as s}from"./Line-j-OJn65R.js";import{X as p}from"./XAxis-DGRapR7y.js";import{T as c}from"./Tooltip-tLhDaVhQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-TzUeiNjP.js";import"./resolveDefaultProps-CSaM5RST.js";import"./get-CjriyByo.js";import"./axisSelectors-ClqYSklM.js";import"./redux-toolkit.esm-BPn_YTcJ.js";import"./index-BCpK-ST5.js";import"./index-BlmxtBPO.js";import"./polarAxisSelectors-Gouo88zg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NNrKGlGH.js";import"./index-MuZ7UtNE.js";import"./index-f3nQZEHo.js";import"./renderedTicksSlice-BpJT8-CD.js";import"./index-XGz9L9Td.js";import"./fillDefinitions-DivtCVOF.js";import"./CartesianChart-DySQJodI.js";import"./chartDataContext-ouIGtyQJ.js";import"./CategoricalChart-BiO8mAgu.js";import"./getRadiusAndStrokeWidthFromDot-De21Aw8u.js";import"./Layer-JwOGh63f.js";import"./Curve-CeEn0U3n.js";import"./types-DmdIKPBn.js";import"./step-CAyB_Pnm.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dto1JkmS.js";import"./dataEntryStyles-q4AYdUlo.js";import"./Label-DBuQXTOa.js";import"./Text-gtNBju10.js";import"./ZIndexLayer-DFrzAyKZ.js";import"./ActivePoints-DkBKmOLw.js";import"./Dot-Bh3Lyy9C.js";import"./activeStyles-C5gIEGSy.js";import"./useAnimationId-BRP8Jpjz.js";import"./Symbols-Dt0DsGqb.js";import"./symbol-CioYL77S.js";import"./ErrorBarContext-CGCWNw4E.js";import"./SetGraphicalItem-mXfcFmfW.js";import"./ActiveShapeUtils-hJjfS1Cd.js";import"./useEffectiveDataKey-sXZr6kVB.js";import"./CartesianAxis-CufkTY1s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-DOid3lrR.js";import"./uniqBy-DBAuRDWy.js";import"./iteratee-BryMdsRr.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Ct8hZAiE.js";import"./Rectangle-DrLoFEpG.js";import"./util-Dxo8gN5i.js";import"./Sector-9afiwtMl.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const [isHovered, setIsHovered] = useState(false);
    const onMouseEnter = useCallback(() => {
      setIsHovered(true);
    }, [setIsHovered]);
    const onMouseLeave = useCallback(() => {
      setIsHovered(false);
    }, [setIsHovered]);
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart {...args}>
          <Line onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} dataKey="uv" strokeWidth={isHovered ? 8 : 4} animationDuration={5000} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData
  }
}`,...(u=(l=r.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var g,v,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div>
        <LineChart {...args} id="BookOne" className="BookOne">
          <Line isAnimationActive={false} name="BookOne" type="monotone" dataKey="uv" stroke="#111" />
          <XAxis dataKey="name" />
          <Tooltip active />
        </LineChart>
        <LineChart {...args} id="BookTwo" className="BookTwo">
          <Line isAnimationActive={false} name="BookTwo" type="monotone" dataKey="uv" stroke="#ff7300" />
          <XAxis dataKey="name" />
          <Tooltip />
        </LineChart>
      </div>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(LineChartArgs),
    data: pageData,
    syncId: 'example-syncId',
    width: 400,
    height: 400
  }
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Oe as __namedExportsOrder,Ke as default};
