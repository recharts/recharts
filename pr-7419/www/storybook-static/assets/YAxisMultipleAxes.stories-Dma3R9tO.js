import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as _,j as i}from"./zIndexSlice-Dai-XJdE.js";import{n as e,t as o}from"./Tooltip--Obfbny1.js";import{n as s,t as c}from"./Line-hl4EPgv4.js";import{n as l,t as u}from"./Bar-VXnf_gPm.js";import{n as d,t as f}from"./XAxis-D6N-L2CK.js";import{n as p,t as m}from"./YAxis-0R5m2stv.js";import{n as h,t as g}from"./ComposedChart-BScV_sWq.js";import{r,t as v}from"./Page-C-AoOFnq.js";import{n as y,t as b}from"./utils-CM7sTEwt.js";import{n as x,t as S}from"./YAxisArgs-xsDt9_Xm.js";var C,w,T,E;function D(){return(D=n((()=>{C=a(t()),l(),h(),s(),i(),e(),d(),p(),v(),y(),x(),w={component:m,argTypes:S,title:`Examples/cartesian/YAxis/WithLeftAndRightAxes`},T={render:a=>C.createElement(`article`,{style:{display:`flex`,flexDirection:`column`}},C.createElement(`div`,{style:{width:`100%`}},C.createElement(_,{width:`100%`,height:500},C.createElement(g,{data:r},C.createElement(u,{dataKey:`pv`,fill:`red`,yAxisId:`right`}),C.createElement(u,{dataKey:`uv`,fill:`red`,yAxisId:`right-mirror`}),C.createElement(c,{dataKey:`amt`,fill:`green`,yAxisId:`left`}),C.createElement(c,{dataKey:`amt`,fill:`green`,yAxisId:`left-mirror`}),C.createElement(f,{padding:{left:50,right:50},dataKey:`name`,scale:`band`}),C.createElement(m,{...a,yAxisId:`left`,orientation:`left`,domain:[`dataMin-20`,`dataMax`]}),C.createElement(m,{...a,yAxisId:`left-mirror`,orientation:`left`,mirror:!0,tickCount:8}),C.createElement(m,{...a,yAxisId:`right`,orientation:`right`,domain:[`dataMin-20`,`dataMax`]}),C.createElement(m,{...a,yAxisId:`right-mirror`,orientation:`right`,mirror:!0,tickCount:20}),C.createElement(o,null)))),C.createElement(`h4`,null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:b(S)},E=[`WithLeftAndRightAxes`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as WithLeftAndRightAxes,E as __namedExportsOrder,w as default};