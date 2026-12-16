import{R as t}from"./iframe-By8qh7SO.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DxBcd82g.js";import{R as l}from"./zIndexSlice-DYvehdKD.js";import{C as x}from"./ComposedChart-Bi8FXjYO.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DA5mCMY2.js";import{L as a}from"./Line-BKRhNG7B.js";import{X as c}from"./XAxis-DZAssLIi.js";import{T as g}from"./Tooltip-BFnQybWk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./Label-D57gUSEZ.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./axisSelectors-CLyUm9e_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./Layer-UZpy6dgC.js";import"./types-Bht9R2B7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./RechartsWrapper-8JRUcZyg.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C2Od05qo.js";import"./Rectangle-5i3H5D3l.js";import"./useAnimationId-Did7KwJ3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./tooltipContext-DCqe3ZGl.js";import"./ErrorBarContext-Cg0GPlln.js";import"./activeStyles-Co4xid9S.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./getZIndexFromUnknown-CJPbAN2R.js";import"./useEffectiveDataKey-BD_ET-sv.js";import"./getMaxDotSize-Duh4fGTO.js";import"./Curve-CcnOEgUr.js";import"./step-7DsiQhcv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CTsNPQMA.js";import"./Dot--Looyrtl.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CTE3iLjF.js";import"./Sector-CvX1W39z.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
