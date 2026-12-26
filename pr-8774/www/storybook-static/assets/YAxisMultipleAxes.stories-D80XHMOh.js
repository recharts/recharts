import{R as t}from"./iframe-B1GEy8LO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-B34_6Dfy.js";import{R as l}from"./zIndexSlice-DMs_egzU.js";import{C as x}from"./ComposedChart-CdAHLb8-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-8OmGqZ0M.js";import{L as a}from"./Line-DF2bo3yG.js";import{X as c}from"./XAxis-Cr0NE0-I.js";import{T as g}from"./Tooltip-8pMhsHtB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHJYzkYC.js";import"./get-DkFe6FfX.js";import"./Label-DDIn_x__.js";import"./Text-pZEe5Gvt.js";import"./ZIndexLayer-DDDX7Xyh.js";import"./index-DG29mQpB.js";import"./index-C-wc5kZe.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BXobOe4k.js";import"./redux-toolkit.esm-D5zmdqBX.js";import"./axisSelectors-CwJ2V8Lg.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BBZrv-MR.js";import"./tags-1ets24TJ.js";import"./Layer-B_6w2QdE.js";import"./types-Bf7_w6vB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-pc9PGHSK.js";import"./index-BG9IN9RN.js";import"./index-C1XdGmB1.js";import"./RechartsWrapper-GvrVyg8T.js";import"./index-DhPJic6S.js";import"./fillDefinitions-BS8yEFRs.js";import"./CartesianChart-lMt2xerB.js";import"./chartDataContext-B5cGRl9E.js";import"./CategoricalChart-CuB5bLZy.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-NX5WLjqA.js";import"./Rectangle-BqfaFqCD.js";import"./useAnimationId-BOz-ec0D.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B2qmIpii.js";import"./tooltipContext-CnBNZKS2.js";import"./ErrorBarContext-B_Wy78u-.js";import"./activeStyles-DiZ59SwP.js";import"./SetGraphicalItem-DeB2VrGf.js";import"./getZIndexFromUnknown-Cz4dVZvY.js";import"./useEffectiveDataKey-BlgKINjO.js";import"./zoomAnimationRegistry-CvSJ8A2c.js";import"./Curve-BZQ11izg.js";import"./step-C21CcBBw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D4ikAvxB.js";import"./Dot-ClaSiCL7.js";import"./Symbols-D0PCVm2V.js";import"./symbol-Bl5Pdrm_.js";import"./useIsDotOffScreen-D1VO5dTs.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DBw5El0E.js";import"./Sector-yVECaiXG.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
