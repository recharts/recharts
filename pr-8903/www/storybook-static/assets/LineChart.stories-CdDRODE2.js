import{r as i,R as e}from"./iframe-CUSbe4ub.js";import{L as m}from"./LineChartArgs-BLaR67-W.js";import{g as y}from"./utils-ePvtT4un.js";import{p as A}from"./Page-Cj8EiXz7.js";import{L as a}from"./LineChart-v2qBYKgR.js";import{R as C}from"./zIndexSlice-CmOK1ko4.js";import{L as s}from"./Line-DEwTGCXf.js";import{X as p}from"./XAxis-DEcKYjCp.js";import{T as c}from"./Tooltip-CWeaoZQw.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Baj-kcT7.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-THeD19Vk.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./once-Cymp7K-m.js";import"./Layer-i2wq7CbD.js";import"./Curve-C-mXbnPL.js";import"./types-Dkq0YXSG.js";import"./step-Dryr6jsZ.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./useAnimationId-U0Eh2UHC.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Label-BYo66Wkp.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./activeStyles-CKBp_SfU.js";import"./ErrorBarContext-CdvvzSTr.js";import"./SetGraphicalItem-D_ehySEa.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./getTicks-B8mudKBU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Ed2HmkZN.js";import"./Rectangle-BYp3zzqw.js";import"./util-Dxo8gN5i.js";import"./Sector-bEYsH3Ci.js";const Ke={argTypes:m,component:a},r={name:"Simple",render:t=>{const[f,o]=i.useState(!1),k=i.useCallback(()=>{o(!0)},[o]),L=i.useCallback(()=>{o(!1)},[o]);return e.createElement(C,{width:"100%",height:400},e.createElement(a,{...t},e.createElement(s,{onMouseEnter:k,onMouseLeave:L,dataKey:"uv",strokeWidth:f?8:4,animationDuration:5e3})))},args:{...y(m),data:A}},n={render:t=>e.createElement("div",null,e.createElement(a,{...t,id:"BookOne",className:"BookOne"},e.createElement(s,{isAnimationActive:!1,name:"BookOne",type:"monotone",dataKey:"uv",stroke:"#111"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,{active:!0})),e.createElement(a,{...t,id:"BookTwo",className:"BookTwo"},e.createElement(s,{isAnimationActive:!1,name:"BookTwo",type:"monotone",dataKey:"uv",stroke:"#ff7300"}),e.createElement(p,{dataKey:"name"}),e.createElement(c,null))),args:{...y(m),data:A,syncId:"example-syncId",width:400,height:400}},Oe=["API","SynchronizedTooltip"];var d,l,u;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
