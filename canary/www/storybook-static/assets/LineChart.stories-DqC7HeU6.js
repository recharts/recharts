import{r as i,R as e}from"./iframe-C3LuKeu5.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CbhpL3Ka.js";import{R as C}from"./zIndexSlice-D7YuBunP.js";import{L as s}from"./Line-DcBIim1R.js";import{X as p}from"./XAxis-CKLOuVhx.js";import{T as c}from"./Tooltip-Dd2qJKWk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C4uL4WvF.js";import"./resolveDefaultProps-CfRyrFc8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DEuqjOVq.js";import"./redux-toolkit.esm-BT5Z6NBc.js";import"./index-Bj_4e7Ax.js";import"./index-CH1bz6K6.js";import"./viewport-DjiaIk91.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DpLxRa2P.js";import"./index-CL8_z5f6.js";import"./renderedTicksSlice-JhGRarrV.js";import"./index-DBqY3nX0.js";import"./fillDefinitions-CoKSLc8k.js";import"./CartesianChart-Cz2rX60h.js";import"./chartDataContext-4oI2m_f2.js";import"./CategoricalChart-BbQv1lDW.js";import"./once-Cymp7K-m.js";import"./Layer-BEbWYaFf.js";import"./Curve-BspcUyZN.js";import"./types-CcRZO7Hy.js";import"./step-BqjvTLVM.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BKBVsERT.js";import"./useAnimationId-BJfcpnqf.js";import"./dataEntryStyles-GKMWCIWl.js";import"./Label-Hn7FHlXG.js";import"./Text-DMS1A51B.js";import"./ZIndexLayer-DjjWLIvu.js";import"./ActivePoints-CyNlQuZF.js";import"./Dot-BTuWTO85.js";import"./Symbols-gnxOnTNS.js";import"./symbol-BA5-9k00.js";import"./activeStyles-DCW8jfR5.js";import"./ErrorBarContext-Czy3e7eb.js";import"./SetGraphicalItem-CwqrU6vt.js";import"./useIsDotOffScreen-BMFuJZih.js";import"./ActiveShapeUtils-BAZlOz39.js";import"./useEffectiveDataKey-D03zpfMB.js";import"./CartesianAxis-Bo135qYD.js";import"./tags-1ets24TJ.js";import"./getTicks-WnKlnDsB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B4rxNJKr.js";import"./Rectangle-l2HhqZLJ.js";import"./util-Dxo8gN5i.js";import"./Sector-ByWre9Uy.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
