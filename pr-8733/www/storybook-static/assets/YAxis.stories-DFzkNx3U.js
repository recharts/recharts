import{R as t}from"./iframe-CzmI0hLl.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-D7GSPUuq.js";import{R as h}from"./zIndexSlice-COq5pk6f.js";import{L as A}from"./LineChart-BIGVVJrA.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DQ9ss7og.js";import{X as f}from"./XAxis-MSkpW47S.js";import{L as E}from"./Legend-CIRHe7g3.js";import{L as i}from"./Line-BsXgGufU.js";import{T as v}from"./Tooltip-BT0Vuo_W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaC_RIul.js";import"./get-DkFe6FfX.js";import"./Label-B0JbmJru.js";import"./Text-BrJK9Aje.js";import"./ZIndexLayer-e8a_sAuO.js";import"./index-B-QVIPsH.js";import"./index-CV_Cz3tU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWnwIHC4.js";import"./redux-toolkit.esm-Dnk-fqd6.js";import"./axisSelectors-DA_aVUGn.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cx7BlOcp.js";import"./tags-1ets24TJ.js";import"./Layer-CxIEpyy9.js";import"./types-yhQaf32_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CHnEVdcs.js";import"./index-CQXSC00-.js";import"./index-DBJSZKM-.js";import"./RechartsWrapper-0n_o8D1v.js";import"./index-Dj21xzkz.js";import"./fillDefinitions-BJxX2P5e.js";import"./CartesianChart-DHHiTk_R.js";import"./chartDataContext-BrdFErJC.js";import"./CategoricalChart-DjvtaV_d.js";import"./Symbols-B_G0pLlY.js";import"./symbol-DSfAHxrw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-CySylA-N.js";import"./dataEntryStyles-CvVwwJEj.js";import"./Curve-Ax-wbDja.js";import"./step-CAXZpKKJ.js";import"./useAnimationId-D4wn6DqC.js";import"./ActivePoints-Dn9TCc-q.js";import"./Dot-BTV5YnyI.js";import"./activeStyles-CPMEiR1t.js";import"./ErrorBarContext-1TMR3c6G.js";import"./SetGraphicalItem-DOy-i4yY.js";import"./ActiveShapeUtils-DHd361Qc.js";import"./useEffectiveDataKey-DuAQYPTp.js";import"./Cross-CfeiecN5.js";import"./Rectangle-DlW5lTZ4.js";import"./util-Dxo8gN5i.js";import"./Sector-CeMhPqvR.js";const St={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Wt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
