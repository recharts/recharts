import{r as i,R as e}from"./iframe-CUOcZ7-y.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-CmdaMOrI.js";import{R as C}from"./zIndexSlice-D7sLOh3C.js";import{L as s}from"./Line-NYaGu0O_.js";import{X as p}from"./XAxis-DWePWK_X.js";import{T as c}from"./Tooltip-MkPVwwrP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-GtX1FCWx.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CacJofA_.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./useIsDotOffScreen-BFsKKDtZ.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Label-CKmVEHYH.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./Layer-pRH1dFyo.js";import"./Curve-DvrveXnb.js";import"./types-oLPF9o_D.js";import"./step-tD2NeLNL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-xBJtgWeF.js";import"./ActivePoints-C0MmyPC-.js";import"./Dot-DiUcoiRj.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./activeStyles-Bz5oJTHy.js";import"./ErrorBarContext-pLRve18a.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./useEffectiveDataKey-DmDjsr6A.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-6ooit3yo.js";import"./Rectangle-BfAWvAdJ.js";import"./util-Dxo8gN5i.js";import"./Sector-c4-npozW.js";const Ie={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Se=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(h=(v=n.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};export{r as API,n as SynchronizedTooltip,Se as __namedExportsOrder,Ie as default};
