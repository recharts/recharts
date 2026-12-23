import{R as t}from"./iframe-ictCHNyT.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-C9bzC0o9.js";import{R as h}from"./zIndexSlice-DjYUX2iu.js";import{L as A}from"./LineChart-Cy9VpIrN.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-CEHbOnxC.js";import{X as f}from"./XAxis-DQOIvRSX.js";import{L as E}from"./Legend-BAhl1GAC.js";import{L as i}from"./Line-CY91JQ9k.js";import{T as v}from"./Tooltip-C_Th4iJL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiASaG_G.js";import"./get-DkFe6FfX.js";import"./Label-FKm0yEkx.js";import"./Text-BoA2heJz.js";import"./ZIndexLayer-7R_G3qA3.js";import"./index-DPK2Svme.js";import"./index-E0gFRcaH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CXjsaT0h.js";import"./redux-toolkit.esm-BGOzl3iC.js";import"./axisSelectors-KIYJiDBK.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D8kND-Zu.js";import"./tags-1ets24TJ.js";import"./Layer-BLL7Rb2N.js";import"./types-DYHgoH3P.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-1K0sGoCN.js";import"./index-CAyFqS-w.js";import"./index-6l9UZB18.js";import"./RechartsWrapper-VRA9jgHl.js";import"./index-Bq3d8nIh.js";import"./fillDefinitions-BAel5jiD.js";import"./CartesianChart-CdLpSKnH.js";import"./chartDataContext-5bjR7VoJ.js";import"./CategoricalChart-BRSVDJll.js";import"./Symbols-DZE2Zsex.js";import"./symbol-DM-dVgOs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-BL7Bk2Wg.js";import"./dataEntryStyles-DV46PUOK.js";import"./Curve-CT5s5DIm.js";import"./step-icVLEgcf.js";import"./useAnimationId-QmEGd9NW.js";import"./ActivePoints-C5BlsxIt.js";import"./Dot-BH5UnWZD.js";import"./activeStyles-Bw51hVMV.js";import"./ErrorBarContext-IKgsXnDv.js";import"./SetGraphicalItem-2i9Bnl__.js";import"./ActiveShapeUtils-DoSE4D0M.js";import"./useEffectiveDataKey-Qoctu4jF.js";import"./Cross-DZ9JMKaj.js";import"./Rectangle-BW5LQ27D.js";import"./util-Dxo8gN5i.js";import"./Sector-DTvGAGY8.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Wt as __namedExportsOrder,St as default};
