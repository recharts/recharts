import{r as i,R as e}from"./iframe-Dw8bzkSQ.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-Dpcgt_u1.js";import{R as C}from"./zIndexSlice-DrjTJiM9.js";import{L as s}from"./Line-DOwKaaA5.js";import{X as p}from"./XAxis-DAILV4nG.js";import{T as c}from"./Tooltip-CjGj5gi7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-diq01je9.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./axisSelectors-KCwYuGJx.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./viewport-rLv-xDZ0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./CartesianChart-DDJiaTaH.js";import"./chartDataContext-CW-sKWzs.js";import"./CategoricalChart-Dy915mOt.js";import"./once-Cymp7K-m.js";import"./Layer-wpvEyzub.js";import"./Curve-8MNNaZ6B.js";import"./types-BWaKHFg9.js";import"./step-DtX0Eu8y.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./useAnimationId-BmgJ-n0X.js";import"./dataEntryStyles-BXFQXUYy.js";import"./Label-Bv59mBZH.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./ActivePoints-DwTSElfA.js";import"./Dot-DEcd47wF.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./activeStyles-CMN4GWaI.js";import"./ErrorBarContext-Dn90pPJp.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./useIsDotOffScreen-BV-aPgv3.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./useEffectiveDataKey-e1WTRTge.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./getTicks-fDcik3lS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DJJPhZaE.js";import"./Rectangle-TLEHolbl.js";import"./util-Dxo8gN5i.js";import"./Sector-BMw8hCrJ.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
