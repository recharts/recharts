import{r as i,R as e}from"./iframe-BBMbOc_X.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-iYcg1tly.js";import{R as C}from"./zIndexSlice-C-j-ysJz.js";import{L as s}from"./Line-K7xr-BZ3.js";import{X as p}from"./XAxis-CdrPk8fy.js";import{T as c}from"./Tooltip-B5cT-2Tj.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BPH3aO2D.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cc7XTECD.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./viewport-Ciz-inVK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./once-Cymp7K-m.js";import"./Layer-B2ym0fDq.js";import"./Curve-CFL6tDTd.js";import"./types-Cn4iB_4h.js";import"./step-soJO17g7.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./useAnimationId-ZnFjz7QQ.js";import"./dataEntryStyles-CNdncmw2.js";import"./Label-BbpM34ay.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./ActivePoints-CROGgONT.js";import"./Dot-CX-60fUB.js";import"./Symbols-BbIA_1kw.js";import"./symbol-GHnEWM3n.js";import"./activeStyles-CuvKckgj.js";import"./ErrorBarContext-GZKJQxyj.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./useIsDotOffScreen-CIxKPGlo.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./useEffectiveDataKey-ByTwycxx.js";import"./CartesianAxis-BeTziRrJ.js";import"./tags-1ets24TJ.js";import"./getTicks-DdQz47DB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BRCDao09.js";import"./Rectangle-DRr31MY1.js";import"./util-Dxo8gN5i.js";import"./Sector-DNbCt4kk.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
