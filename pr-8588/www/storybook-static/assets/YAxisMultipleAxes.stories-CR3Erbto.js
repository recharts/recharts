import{R as t}from"./iframe-BruR2BgF.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-t7Ww8OTd.js";import{R as l}from"./zIndexSlice-CA0LK5r9.js";import{C as x}from"./ComposedChart-TD0y7I5L.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DTHWY0wq.js";import{L as a}from"./Line-DcwZEGeT.js";import{X as c}from"./XAxis-CRUoSPej.js";import{T as g}from"./Tooltip-XmimTo4g.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGosBEfX.js";import"./get-DkFe6FfX.js";import"./Label-BK7bFza8.js";import"./Text-D7WJ7Kp4.js";import"./ZIndexLayer-CaMqKB78.js";import"./index-Ce_PpaE8.js";import"./index-DePYXkMI.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CoYJaVSJ.js";import"./redux-toolkit.esm-DVAGts0s.js";import"./axisSelectors-DMdyIrfX.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bt7RD8NX.js";import"./tags-1ets24TJ.js";import"./Layer-b0mqLnmf.js";import"./types-Dmepnu-W.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7ZYm1TE.js";import"./index-CX1CxPEL.js";import"./index-BFx3_oUP.js";import"./RechartsWrapper-B_RWZrDZ.js";import"./index-BlQmulsN.js";import"./fillDefinitions-DlUTN5c2.js";import"./CartesianChart-DJHvKHNH.js";import"./chartDataContext-BK_q-vYN.js";import"./CategoricalChart-DohTEfAs.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C9Y2gEcv.js";import"./Rectangle-Z4MdDYFZ.js";import"./useAnimationId-yakYE91a.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Du7CRunc.js";import"./tooltipContext-Dwjfhd8T.js";import"./ErrorBarContext-CTTr5Lzm.js";import"./activeStyles-BjtuPLPI.js";import"./SetGraphicalItem-_Odk-GXd.js";import"./getZIndexFromUnknown-CMeS8PiV.js";import"./useEffectiveDataKey-CZ_ZhXpt.js";import"./getRadiusAndStrokeWidthFromDot-BS9OTozv.js";import"./Curve-hQKGDZMF.js";import"./step-D6_bt8St.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DRTs5a8i.js";import"./Dot-BPQjfr43.js";import"./Symbols-CSLdT_F5.js";import"./symbol-DdFwJHM5.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CrCeMDzC.js";import"./Sector-C3RxICD5.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
