import{r as i,R as e}from"./iframe-CMoD9lim.js";import{L as m}from"./LineChartArgs-C6kzjQAk.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-BKaZ4Pxj.js";import{R as C}from"./zIndexSlice-CG49Pjdz.js";import{L as s}from"./Line-7XNNRYgu.js";import{X as p}from"./XAxis-DsMl6QNj.js";import{T as c}from"./Tooltip-B4cMDBHT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BlHWXmTO.js";import"./resolveDefaultProps-yfYxX40z.js";import"./get-CjriyByo.js";import"./axisSelectors-BqK4FS8e.js";import"./redux-toolkit.esm-D7K7OKLs.js";import"./index-ff2Z7khU.js";import"./index-BOuJlj_C.js";import"./polarAxisSelectors-B_exPFge.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BqW53hk1.js";import"./index-BySAyKyj.js";import"./index-BtZP3qJx.js";import"./renderedTicksSlice-uLqqubYp.js";import"./index-DK32M0Q9.js";import"./fillDefinitions-Bb_xbQv8.js";import"./CartesianChart-D91Tj77U.js";import"./chartDataContext-B7jhRwFH.js";import"./CategoricalChart-GHPHekc5.js";import"./getRadiusAndStrokeWidthFromDot-DEdkGojA.js";import"./Layer-CBqor8LB.js";import"./Curve-Cm-turVQ.js";import"./types-CoUzEILh.js";import"./step-BQtMLCy4.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DGLxxQeu.js";import"./Label-DbUMlf8U.js";import"./Text-BUh1Y8o7.js";import"./ZIndexLayer-B0AaZENQ.js";import"./ActivePoints-CssmXpiX.js";import"./Dot-CUWN0i-F.js";import"./activeStyles-Bp5aHhVG.js";import"./useAnimationId-4IQWKMnC.js";import"./Symbols-B3tfcZWg.js";import"./symbol-1Y5mqw-P.js";import"./ErrorBarContext-DZYZBLV0.js";import"./SetGraphicalItem-DxRePB76.js";import"./ActiveShapeUtils-BY6VCKnK.js";import"./useEffectiveDataKey-B7WkYjY5.js";import"./CartesianAxis-D7xZBhZR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-ChACINPU.js";import"./uniqBy-CuY7s1tO.js";import"./iteratee-C3yS0NCc.js";import"./isArguments-yB-y1yaH.js";import"./Cross-D37iYGcO.js";import"./Rectangle-ht_DVSud.js";import"./util-Dxo8gN5i.js";import"./Sector-BtG-_qD4.js";const we={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Ke=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Ke as __namedExportsOrder,we as default};
