import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as p,j as i}from"./zIndexSlice-V8uPcAtV.js";import{n as e,t as o}from"./Tooltip-kRDfJPAr.js";import{n as s,t as c}from"./Line-k6hEOD-1.js";import{n as l,t as u}from"./XAxis-DZviH18s.js";import{n as d,t as f}from"./LineChart-CPx5QYXR.js";import{r,t as m}from"./Page-C-AoOFnq.js";import{n as h,t as g}from"./utils-CM7sTEwt.js";import{n as _,t as v}from"./LineChartArgs-c5pJ3hO1.js";var y,b,x,S,C;function w(){return(w=n((()=>{y=a(t()),m(),s(),d(),i(),e(),l(),_(),h(),b={argTypes:v,component:f},x={name:`Simple`,render:a=>{let[n,t]=y.useState(!1),i=y.useCallback(()=>{t(!0)},[t]),e=y.useCallback(()=>{t(!1)},[t]);return y.createElement(p,{width:`100%`,height:400},y.createElement(f,a,y.createElement(c,{onMouseEnter:i,onMouseLeave:e,dataKey:`uv`,strokeWidth:n?8:4,animationDuration:5e3})))},args:{...g(v),data:r}},S={render:a=>y.createElement(`div`,null,y.createElement(f,{...a,id:`BookOne`,className:`BookOne`},y.createElement(c,{isAnimationActive:!1,name:`BookOne`,type:`monotone`,dataKey:`uv`,stroke:`#111`}),y.createElement(u,{dataKey:`name`}),y.createElement(o,{active:!0})),y.createElement(f,{...a,id:`BookTwo`,className:`BookTwo`},y.createElement(c,{isAnimationActive:!1,name:`BookTwo`,type:`monotone`,dataKey:`uv`,stroke:`#ff7300`}),y.createElement(u,{dataKey:`name`}),y.createElement(o,null))),args:{...g(v),data:r,syncId:`example-syncId`,width:400,height:400}},C=[`API`,`SynchronizedTooltip`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}}})))()}w();export{x as API,S as SynchronizedTooltip,C as __namedExportsOrder,b as default};